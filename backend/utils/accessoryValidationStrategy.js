
class StudentIdValidationStrategy {
    validate(params) {
        const errors = [];

        if (!Number.isInteger(Number(params.studentId)) ||
            Number(params.studentId) <= 0) {
            errors.push("Valid student ID is required");
        }

        return errors;
    }
}

class TeacherIdValidationStrategy {
    validate(params) {
        const errors = [];

        if (!Number.isInteger(Number(params.teacherId)) ||
            Number(params.teacherId) <= 0) {
            errors.push("Valid teacher ID is required");
        }

        return errors;
    }
}

class StaffIdValidationStrategy {
    validate(params) {
        const errors = [];

        if (!Number.isInteger(Number(params.staffId)) ||
            Number(params.staffId) <= 0) {
            errors.push("Valid staff ID is required");
        }

        return errors;
    }
}

class CertificateValidationStrategy {
    validate(params) {
        const errors = [];

        if (!Number.isInteger(Number(params.studentId)) ||
            Number(params.studentId) <= 0) {
            errors.push("Valid student ID is required");
        }

        return errors;
    }
}

class AdmitCardValidationStrategy {
    validate(params) {
        const errors = [];

        if (!Number.isInteger(Number(params.studentId)) ||
            Number(params.studentId) <= 0) {
            errors.push("Valid student ID is required");
        }

        if (!Number.isInteger(Number(params.examId)) ||
            Number(params.examId) <= 0) {
            errors.push("Valid exam ID is required");
        }

        return errors;
    }
}

class AccessoryValidationContext {
    constructor(strategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy) {
        this.strategy = strategy;
    }

    validate(params) {
        return this.strategy.validate(params);
    }
}

const strategies = {
    student_id: new StudentIdValidationStrategy(),
    teacher_id: new TeacherIdValidationStrategy(),
    staff_id: new StaffIdValidationStrategy(),
    certificate: new CertificateValidationStrategy(),
    admit_card: new AdmitCardValidationStrategy()
};

module.exports = {
    AccessoryValidationContext,
    strategies
};
