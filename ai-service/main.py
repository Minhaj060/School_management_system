
from fastapi import FastAPI
from pydantic import BaseModel, Field

from models.performance_model import predict_student_risk
from models.attendance_model import detect_attendance_anomaly
from services.report_service import generate_progress_report
from services.chatbot_service import get_chatbot_response

app = FastAPI(
    title="School Management AI Service",
    description="AI features for School Management System",
    version="1.0.0"
)


# Feature 1: Performance Prediction Input
class StudentPerformance(BaseModel):
    attendance: float = Field(ge=0, le=100)
    previous_marks: float = Field(ge=0, le=100)
    assignment_score: float = Field(ge=0, le=100)
    

class ChatbotInput(BaseModel):
    message: str = Field(min_length=1, max_length=500)
# Feature 2: Attendance Anomaly Input
class AttendanceData(BaseModel):
    attendance: float = Field(ge=0, le=100)


# Feature 3: Progress Report Input
class ProgressReportInput(BaseModel):
    student_name: str
    average_marks: float = Field(ge=0, le=100)
    attendance: float = Field(ge=0, le=100)
    strong_subjects: list[str]
    weak_subjects: list[str]


@app.get("/")
def home():
    return {
        "message": "School Management AI Service is running!",
        "status": "success"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


# Feature 1: Student Performance Prediction
@app.post("/predict-performance")
def predict_performance(student: StudentPerformance):

    result = predict_student_risk(
        attendance=student.attendance,
        previous_marks=student.previous_marks,
        assignment_score=student.assignment_score
    )

    return {
        "success": True,
        "prediction": result
    }


# Feature 2: Attendance Anomaly Detection
@app.post("/detect-attendance")
def detect_attendance(data: AttendanceData):

    result = detect_attendance_anomaly(
        attendance=data.attendance
    )

    return {
        "success": True,
        "prediction": result
    }


# Feature 3: AI Progress Report
@app.post("/generate-report")
def generate_report(data: ProgressReportInput):

    result = generate_progress_report(
        student_name=data.student_name,
        average_marks=data.average_marks,
        attendance=data.attendance,
        strong_subjects=data.strong_subjects,
        weak_subjects=data.weak_subjects
    )

    return {
        "success": True,
        "report": result
    }
# Feature 4: Parent/Student Chatbot
@app.post("/chatbot")
def chatbot(data: ChatbotInput):

    result = get_chatbot_response(data.message)

    return {
        "success": True,
        "response": result
    }