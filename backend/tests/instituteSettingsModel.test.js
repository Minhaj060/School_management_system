
const test = require("node:test");
const assert = require("node:assert/strict");
const Module = require("node:module");

const originalLoad = Module._load;

let mockDb;
let instituteSettingsModel;

function setupModel() {
    mockDb = {
        query: async () => [[], []]
    };

    Module._load = function (request, parent, isMain) {
        if (
            request === "../config/db" &&
            parent.filename.includes("instituteSettingsModel")
        ) {
            return mockDb;
        }

        return originalLoad.call(this, request, parent, isMain);
    };

    delete require.cache[
        require.resolve("../models/instituteSettingsModel")
    ];

    instituteSettingsModel = require("../models/instituteSettingsModel");
}

function restoreModel() {
    Module._load = originalLoad;
}

// ================= GET INSTITUTE SETTINGS =================

test("getInstituteSettings returns institute settings", async () => {
    setupModel();

    mockDb.query = async () => [[{
        setting_id: 1,
        institute_name: "Test School",
        eiin: "123456",
        address: "Dhaka, Bangladesh",
        phone: "01712345678",
        email: "test@school.com",
        website: "https://school.com",
        logo_path: "uploads/logo.png",
        academic_year: "2026"
    }], []];

    const result = await instituteSettingsModel.getInstituteSettings();

    assert.equal(result.setting_id, 1);
    assert.equal(result.institute_name, "Test School");
    assert.equal(result.eiin, "123456");
    assert.equal(result.academic_year, "2026");

    restoreModel();
});

test("getInstituteSettings returns null when settings do not exist", async () => {
    setupModel();

    mockDb.query = async () => [[], []];

    const result = await instituteSettingsModel.getInstituteSettings();

    assert.equal(result, null);

    restoreModel();
});

test("getInstituteSettings returns the first settings record", async () => {
    setupModel();

    mockDb.query = async () => [[
        {
            setting_id: 1,
            institute_name: "First School"
        },
        {
            setting_id: 2,
            institute_name: "Second School"
        }
    ], []];

    const result = await instituteSettingsModel.getInstituteSettings();

    assert.equal(result.setting_id, 1);
    assert.equal(result.institute_name, "First School");

    restoreModel();
});

test("getInstituteSettings handles database error", async () => {
    setupModel();

    mockDb.query = async () => {
        throw new Error("Database error");
    };

    await assert.rejects(
        instituteSettingsModel.getInstituteSettings(),
        /Database error/
    );

    restoreModel();
});

// ================= SAVE INSTITUTE SETTINGS =================

test("saveInstituteSettings inserts new institute settings", async () => {
    setupModel();

    let calls = 0;

    const settingsData = {
        institute_name: "Test School",
        eiin: "123456",
        address: "Dhaka, Bangladesh",
        phone: "01712345678",
        email: "test@school.com",
        website: "https://school.com",
        logo_path: "uploads/logo.png",
        academic_year: "2026"
    };

    mockDb.query = async (sql, values) => {
        calls++;

        if (calls === 1) {
            assert.ok(sql.includes("SELECT"));
            return [[], []];
        }

        if (calls === 2) {
            assert.ok(sql.includes("INSERT"));

            assert.deepEqual(values, [
                "Test School",
                "123456",
                "Dhaka, Bangladesh",
                "01712345678",
                "test@school.com",
                "https://school.com",
                "uploads/logo.png",
                "2026"
            ]);

            return [{ insertId: 1 }, []];
        }

        return [[{
            setting_id: 1,
            ...settingsData
        }], []];
    };

    const result = await instituteSettingsModel.saveInstituteSettings(
        settingsData
    );

    assert.equal(calls, 3);
    assert.equal(result.setting_id, 1);
    assert.equal(result.institute_name, "Test School");

    restoreModel();
});

test("saveInstituteSettings updates existing institute settings", async () => {
    setupModel();

    let calls = 0;

    const settingsData = {
        institute_name: "Updated School",
        eiin: "654321",
        address: "Chittagong, Bangladesh",
        phone: "01812345678",
        email: "updated@school.com",
        website: "https://updatedschool.com",
        logo_path: "uploads/new-logo.png",
        academic_year: "2027"
    };

    mockDb.query = async (sql, values) => {
        calls++;

        if (calls === 1) {
            assert.ok(sql.includes("SELECT"));

            return [[{
                setting_id: 1,
                institute_name: "Old School"
            }], []];
        }

        if (calls === 2) {
            assert.ok(sql.includes("UPDATE"));

            assert.deepEqual(values, [
                "Updated School",
                "654321",
                "Chittagong, Bangladesh",
                "01812345678",
                "updated@school.com",
                "https://updatedschool.com",
                "uploads/new-logo.png",
                "2027",
                1
            ]);

            return [{ affectedRows: 1 }, []];
        }

        return [[{
            setting_id: 1,
            ...settingsData
        }], []];
    };

    const result = await instituteSettingsModel.saveInstituteSettings(
        settingsData
    );

    assert.equal(calls, 3);
    assert.equal(result.setting_id, 1);
    assert.equal(result.institute_name, "Updated School");
    assert.equal(result.academic_year, "2027");

    restoreModel();
});

test("saveInstituteSettings handles database error during initial lookup", async () => {
    setupModel();

    mockDb.query = async () => {
        throw new Error("Database error");
    };

    await assert.rejects(
        instituteSettingsModel.saveInstituteSettings({
            institute_name: "Test School"
        }),
        /Database error/
    );

    restoreModel();
});

test("saveInstituteSettings handles database error during insert", async () => {
    setupModel();

    let calls = 0;

    mockDb.query = async () => {
        calls++;

        if (calls === 1) {
            return [[], []];
        }

        throw new Error("Insert failed");
    };

    await assert.rejects(
        instituteSettingsModel.saveInstituteSettings({
            institute_name: "Test School",
            eiin: null,
            address: null,
            phone: null,
            email: null,
            website: null,
            logo_path: null,
            academic_year: null
        }),
        /Insert failed/
    );

    restoreModel();
});

test("saveInstituteSettings handles database error during update", async () => {
    setupModel();

    let calls = 0;

    mockDb.query = async () => {
        calls++;

        if (calls === 1) {
            return [[{
                setting_id: 1,
                institute_name: "Old School"
            }], []];
        }

        throw new Error("Update failed");
    };

    await assert.rejects(
        instituteSettingsModel.saveInstituteSettings({
            institute_name: "Updated School",
            eiin: null,
            address: null,
            phone: null,
            email: null,
            website: null,
            logo_path: null,
            academic_year: null
        }),
        /Update failed/
    );

    restoreModel();
});
