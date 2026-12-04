
const test = require("node:test");
const assert = require("node:assert/strict");

const {
    AccessoryValidationContext,
    strategies
} = require("../utils/accessoryValidationStrategy");

// Student ID validation
test("student_id - should accept a valid student ID", () => {
    assert.deepEqual(
        strategies.student_id.validate({ studentId: "1" }),
        []
    );
});

test("student_id - should reject an invalid student ID", () => {
    assert.deepEqual(
        strategies.student_id.validate({ studentId: "abc" }),
        ["Valid student ID is required"]
    );
});

// Teacher ID validation
test("teacher_id - should accept a valid teacher ID", () => {
    assert.deepEqual(
        strategies.teacher_id.validate({ teacherId: "2" }),
        []
    );
});

test("teacher_id - should reject an invalid teacher ID", () => {
    assert.deepEqual(
        strategies.teacher_id.validate({ teacherId: "0" }),
        ["Valid teacher ID is required"]
    );
});

// Staff ID validation
test("staff_id - should accept a valid staff ID", () => {
    assert.deepEqual(
        strategies.staff_id.validate({ staffId: "3" }),
        []
    );
});

test("staff_id - should reject an invalid staff ID", () => {
    assert.deepEqual(
        strategies.staff_id.validate({ staffId: "-1" }),
        ["Valid staff ID is required"]
    );
});

// Certificate validation
test("certificate - should accept a valid student ID", () => {
    assert.deepEqual(
        strategies.certificate.validate({ studentId: "4" }),
        []
    );
});

test("certificate - should reject an invalid student ID", () => {
    assert.deepEqual(
        strategies.certificate.validate({ studentId: "1.5" }),
        ["Valid student ID is required"]
    );
});

// Admit card validation
test("admit_card - should accept valid student and exam IDs", () => {
    assert.deepEqual(
        strategies.admit_card.validate({
            studentId: "1",
            examId: "2"
        }),
        []
    );
});

test("admit_card - should reject invalid student and exam IDs", () => {
    assert.deepEqual(
        strategies.admit_card.validate({
            studentId: "abc",
            examId: "xyz"
        }),
        [
            "Valid student ID is required",
            "Valid exam ID is required"
        ]
    );
});

// AccessoryValidationContext
test("ValidationContext - should validate using its initial strategy", () => {
    const context = new AccessoryValidationContext(
        strategies.student_id
    );

    assert.deepEqual(
        context.validate({ studentId: "1" }),
        []
    );
});

test("ValidationContext - should allow changing the strategy", () => {
    const context = new AccessoryValidationContext(
        strategies.student_id
    );

    context.setStrategy(strategies.teacher_id);

    assert.deepEqual(
        context.validate({ teacherId: "2" }),
        []
    );
});
