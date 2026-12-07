
from models.attendance_model import detect_attendance_anomaly

# Test 1: Normal attendance
result1 = detect_attendance_anomaly(90)

# Test 2: Low attendance
result2 = detect_attendance_anomaly(20)

print("Test 1 - Normal Attendance:")
print(result1)

print("\nTest 2 - Low Attendance:")
print(result2)
