
def get_chatbot_response(message):

    question = message.lower().strip()

    if any(word in question for word in ["hello", "hi", "hey"]):
        answer = "Hello! Welcome to School Management System. How can I help you?"

    elif any(word in question for word in ["fee", "payment", "due", "tuition"]):
        answer = "You can check your tuition fees and pending payments from the Student Accounts section."

    elif any(word in question for word in ["attendance", "absent", "present"]):
        answer = "You can check your attendance details from the Attendance section."

    elif any(word in question for word in ["result", "marks", "grade", "exam"]):
        answer = "You can check your examination results and grades from the Results section."

    elif any(word in question for word in ["routine", "class schedule", "timetable"]):
        answer = "You can check your class routine from the Routine section."

    elif any(word in question for word in ["thank", "thanks"]):
        answer = "You're welcome! Feel free to ask me anything."

    else:
        answer = "Sorry, I couldn't understand your question. Please ask about fees, attendance, results, or class routine."

    return {
        "question": message,
        "answer": answer
    }
