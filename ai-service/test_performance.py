
from models.performance_model import predict_student_risk

result = predict_student_risk(
    attendance=85,
    previous_marks=75,
    assignment_score=80
)

print("Student Performance Prediction:")
print(result)
