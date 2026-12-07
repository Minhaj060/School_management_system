
import pandas as pd

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split


# Demo training dataset
data = {
    "attendance": [
        95, 90, 85, 80, 75, 70, 65, 60, 55, 50,
        45, 40, 35, 30, 92, 88, 78, 68, 58, 48,
        98, 93, 82, 72, 62, 52, 42, 32, 87, 77
    ],

    "previous_marks": [
        90, 85, 80, 75, 70, 65, 60, 55, 50, 45,
        40, 35, 30, 25, 88, 82, 72, 62, 52, 42,
        95, 91, 78, 68, 58, 48, 38, 28, 84, 74
    ],

    "assignment_score": [
        90, 85, 80, 75, 70, 65, 60, 55, 50, 45,
        40, 35, 30, 25, 88, 82, 72, 62, 52, 42,
        95, 91, 78, 68, 58, 48, 38, 28, 84, 74
    ],

    "risk": [
        "Low", "Low", "Low", "Low", "Low",
        "Low", "Medium", "Medium", "Medium", "Medium",
        "High", "High", "High", "High", "Low",
        "Low", "Medium", "Medium", "Medium", "High",
        "Low", "Low", "Low", "Medium", "Medium",
        "High", "High", "High", "Low", "Low"
    ]
}


df = pd.DataFrame(data)

X = df[
    ["attendance", "previous_marks", "assignment_score"]
]

y = df["risk"]


X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)


model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X_train, y_train)


def predict_student_risk(
    attendance,
    previous_marks,
    assignment_score
):

    student = pd.DataFrame([{
        "attendance": attendance,
        "previous_marks": previous_marks,
        "assignment_score": assignment_score
    }])

    prediction = model.predict(student)[0]

    return {
        "risk_level": prediction
    }
