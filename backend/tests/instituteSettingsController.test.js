
const test = require("node:test");
const assert = require("node:assert/strict");
const Module = require("node:module");

const originalLoad = Module._load;

let mockModel;
let controller;

function setupController() {
    mockModel = {
        getInstituteSettings: async () => null,
        saveInstituteSettings: async () => ({
            setting_id: 1
        })
    };

    Module._load = function (request, parent, isMain) {
        if (
            request === "../models/instituteSettingsModel" &&
            parent.filename.includes("instituteSettingsController")
        ) {
            return mockModel;
        }

        return originalLoad.call(this, request, parent, isMain);
    };

    delete require.cache[
        require.resolve("../controllers/instituteSettingsController")
    ];

    controller = require("../controllers/instituteSettingsController");
}

function restoreController() {
    Module._load = originalLoad;
}

function mockResponse() {
    return {
        statusCode: 200,
        body: null,

        status(code) {
            this.statusCode = code;
            return this;
        },

        json(data) {
            this.body = data;
            return this;
        }
    };
}

async function callController(method, req = {}) {
    const res = mockResponse();

    await controller[method](
        { body: {}, params: {}, query: {}, ...req },
        res
    );

    return res;
}

// ================= GET SETTINGS =================

test("Controller: getInstituteSettings returns institute settings", async () => {
    setupController();

    mockModel.getInstituteSettings = async () => ({
        setting_id: 1,
        institute_name: "Test School",
        eiin: "123456",
        academic_year: "2026"
    });

    const res = await callController("getInstituteSettings");

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.institute_name, "Test School");

    restoreController();
});

test("Controller: getInstituteSettings returns null when settings do not exist", async () => {
    setupController();

    mockModel.getInstituteSettings = async () => null;

    const res = await callController("getInstituteSettings");

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data, null);

    restoreController();
});

test("Controller: getInstituteSettings handles database error", async () => {
    setupController();

    mockModel.getInstituteSettings = async () => {
        throw new Error("Database error");
    };

    const originalError = console.error;
    console.error = () => {};

    try {
        const res = await callController("getInstituteSettings");

        assert.equal(res.statusCode, 500);
        assert.equal(res.body.success, false);
        assert.equal(res.body.message, "Server error.");
    } finally {
        console.error = originalError;
        restoreController();
    }
});

// ================= UPDATE SETTINGS =================

test("Controller: updateInstituteSettings rejects missing institute name", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            eiin: "123456"
        }
    });

    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
    assert.equal(res.body.message, "Institute name is required.");

    restoreController();
});

test("Controller: updateInstituteSettings rejects empty institute name", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "   "
        }
    });

    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);

    restoreController();
});

test("Controller: updateInstituteSettings rejects invalid email", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "Test School",
            email: "invalid-email"
        }
    });

    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
    assert.equal(
        res.body.message,
        "Please provide a valid email address."
    );

    restoreController();
});

test("Controller: updateInstituteSettings accepts empty email", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "Test School",
            email: ""
        }
    });

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);

    restoreController();
});

test("Controller: updateInstituteSettings rejects institute name exceeding allowed length", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "A".repeat(201)
        }
    });

    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);

    restoreController();
});

test("Controller: updateInstituteSettings rejects EIIN exceeding allowed length", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "Test School",
            eiin: "1".repeat(51)
        }
    });

    assert.equal(res.statusCode, 400);

    restoreController();
});

test("Controller: updateInstituteSettings rejects phone exceeding allowed length", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "Test School",
            phone: "1".repeat(21)
        }
    });

    assert.equal(res.statusCode, 400);

    restoreController();
});

test("Controller: updateInstituteSettings rejects email exceeding allowed length", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "Test School",
            email: "a".repeat(100) + "@test.com"
        }
    });

    assert.equal(res.statusCode, 400);

    restoreController();
});

test("Controller: updateInstituteSettings rejects website exceeding allowed length", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "Test School",
            website: "a".repeat(201)
        }
    });

    assert.equal(res.statusCode, 400);

    restoreController();
});

test("Controller: updateInstituteSettings rejects logo path exceeding allowed length", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "Test School",
            logo_path: "a".repeat(256)
        }
    });

    assert.equal(res.statusCode, 400);

    restoreController();
});

test("Controller: updateInstituteSettings rejects academic year exceeding allowed length", async () => {
    setupController();

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "Test School",
            academic_year: "2".repeat(21)
        }
    });

    assert.equal(res.statusCode, 400);

    restoreController();
});

test("Controller: updateInstituteSettings saves valid settings", async () => {
    setupController();

    mockModel.saveInstituteSettings = async (data) => {
        assert.deepEqual(data, {
            institute_name: "Test School",
            eiin: "123456",
            address: "Dhaka, Bangladesh",
            phone: "01712345678",
            email: "test@school.com",
            website: "https://school.com",
            logo_path: "uploads/logo.png",
            academic_year: "2026"
        });

        return {
            setting_id: 1,
            ...data
        };
    };

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: " Test School ",
            eiin: "123456",
            address: " Dhaka, Bangladesh ",
            phone: "01712345678",
            email: "test@school.com",
            website: "https://school.com",
            logo_path: "uploads/logo.png",
            academic_year: "2026"
        }
    });

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);
    assert.equal(
        res.body.message,
        "Institute settings saved successfully."
    );
    assert.equal(res.body.data.institute_name, "Test School");

    restoreController();
});

test("Controller: updateInstituteSettings converts empty optional fields to null", async () => {
    setupController();

    mockModel.saveInstituteSettings = async (data) => {
        assert.equal(data.eiin, null);
        assert.equal(data.address, null);
        assert.equal(data.phone, null);
        assert.equal(data.email, null);
        assert.equal(data.website, null);
        assert.equal(data.logo_path, null);
        assert.equal(data.academic_year, null);

        return {
            setting_id: 1,
            ...data
        };
    };

    const res = await callController("updateInstituteSettings", {
        body: {
            institute_name: "Test School"
        }
    });

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);

    restoreController();
});

test("Controller: updateInstituteSettings handles database error", async () => {
    setupController();

    mockModel.saveInstituteSettings = async () => {
        throw new Error("Database error");
    };

    const originalError = console.error;
    console.error = () => {};

    try {
        const res = await callController("updateInstituteSettings", {
            body: {
                institute_name: "Test School"
            }
        });

        assert.equal(res.statusCode, 500);
        assert.equal(res.body.success, false);
        assert.equal(res.body.message, "Server error.");
    } finally {
        console.error = originalError;
        restoreController();
    }
});
