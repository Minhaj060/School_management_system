
def generate_progress_report(
    student_name,
    average_marks,
    attendance,
    strong_subjects,
    weak_subjects
):
    if average_marks >= 80:
        performance = "Excellent"
    elif average_marks >= 60:
        performance = "Good"
    elif average_marks >= 40:
        performance = "Average"
    else:
        performance = "Needs Improvement"

    if attendance >= 85:
        attendance_status = "Very Good"
    elif attendance >= 75:
        attendance_status = "Satisfactory"
    else:
        attendance_status = "Needs Improvement"

    strengths = ", ".join(strong_subjects) if strong_subjects else "Not specified"
    weaknesses = ", ".join(weak_subjects) if weak_subjects else "Not specified"

    summary = (
        f"{student_name} has {performance.lower()} academic performance "
        f"with an average score of {average_marks}%. "
        f"Attendance is {attendance_status.lower()} at {attendance}%. "
        f"Strong subjects: {strengths}. "
        f"Subjects needing improvement: {weaknesses}. "
    )

    if average_marks < 60 or attendance < 75:
        recommendation = (
            "The student needs additional academic support, "
            "regular attendance, and teacher guidance."
        )
    else:
        recommendation = (
            "The student should maintain consistent performance "
            "and continue improving academic skills."
        )

    return {
        "student_name": student_name,
        "performance": performance,
        "attendance_status": attendance_status,
        "summary": summary,
        "recommendation": recommendation
    }
