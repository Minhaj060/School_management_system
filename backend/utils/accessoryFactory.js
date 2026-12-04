
class StudentIdCardGenerator {
    async generate(model, params) {
        return model.getStudentIdCardData(params.studentId);
    }
}

class TeacherIdCardGenerator {
    async generate(model, params) {
        return model.getTeacherIdCardData(params.teacherId);
    }
}

class StaffIdCardGenerator {
    async generate(model, params) {
        return model.getStaffIdCardData(params.staffId);
    }
}

class CertificateGenerator {
    async generate(model, params) {
        return model.getCertificateData(params.studentId);
    }
}

class AdmitCardGenerator {
    async generate(model, params) {
        return model.getAdmitCardData(
            params.studentId,
            params.examId
        );
    }
}

class AccessoryFactory {
    createGenerator(type) {
        switch (type) {
            case "student_id":
                return new StudentIdCardGenerator();

            case "teacher_id":
                return new TeacherIdCardGenerator();

            case "staff_id":
                return new StaffIdCardGenerator();

            case "certificate":
                return new CertificateGenerator();

            case "admit_card":
                return new AdmitCardGenerator();

            default:
                return null;
        }
    }
}

module.exports = new AccessoryFactory();
