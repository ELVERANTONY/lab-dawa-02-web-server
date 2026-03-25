const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = process.env.PORT || 4000;

function sendJson(res, statusCode, payload) {
    res.statusCode = statusCode;
    res.end(JSON.stringify(payload));
}

function parseRequestBody(req, callback) {
    let body = "";

    req.on("data", chunk => (body += chunk));

    req.on("end", () => {
        if (!body) {
            return callback(null, {});
        }

        try {
            callback(null, JSON.parse(body));
        } catch (error) {
            callback(error);
        }
    });
}

function validateRequiredStudentFields(student) {
    const requiredFields = [
        { key: "name", label: "nombre" },
        { key: "email", label: "correo" },
        { key: "career", label: "carrera" },
        { key: "phone", label: "numero de celular" }
    ];

    const missingFields = requiredFields
        .filter(field => !String(student[field.key] ?? "").trim())
        .map(field => field.label);

    return {
        isValid: missingFields.length === 0,
        missingFields
    };
}

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    const { method, url } = req;

    if (url === "/students" && method === "GET") {
        return sendJson(res, 200, repo.getAll());
    }

    if (url.startsWith("/students/") && method === "GET") {
        const id = parseInt(url.split("/")[2], 10);
        const student = repo.getById(id);

        if (student) {
            return sendJson(res, 200, student);
        }

        return sendJson(res, 404, { error: "Estudiante no encontrado" });
    }

    if (url === "/students" && method === "POST") {
        return parseRequestBody(req, (error, data) => {
            if (error) {
                return sendJson(res, 400, { error: "JSON invalido" });
            }

            const validation = validateRequiredStudentFields(data);

            if (!validation.isValid) {
                return sendJson(res, 400, {
                    error: "No se puede crear el estudiante sin los campos obligatorios",
                    requiredFields: validation.missingFields
                });
            }

            const newStudent = repo.create(data);
            return sendJson(res, 201, newStudent);
        });
    }

    if (url.startsWith("/students/") && method === "PUT") {
        const id = parseInt(url.split("/")[2], 10);

        return parseRequestBody(req, (error, data) => {
            if (error) {
                return sendJson(res, 400, { error: "JSON invalido" });
            }

            const updated = repo.update(id, data);

            if (updated) {
                return sendJson(res, 200, updated);
            }

            return sendJson(res, 404, { error: "Estudiante no encontrado" });
        });
    }

    if (url === "/ListByStatus" && method === "POST") {
        return parseRequestBody(req, (error, data) => {
            if (error) {
                return sendJson(res, 400, { error: "JSON invalido" });
            }

            if (!String(data.status ?? "").trim()) {
                return sendJson(res, 400, { error: "El campo status es obligatorio" });
            }

            return sendJson(res, 200, repo.listByStatus(data.status));
        });
    }

    if (url === "/ListByGrade" && method === "POST") {
        return parseRequestBody(req, (error, data) => {
            if (error) {
                return sendJson(res, 400, { error: "JSON invalido" });
            }

            const hasExact = data.grade !== undefined;
            const hasMin = data.minGrade !== undefined;
            const hasMax = data.maxGrade !== undefined;

            if (!hasExact && !hasMin && !hasMax) {
                return sendJson(res, 400, {
                    error: "Debe enviar grade, minGrade o maxGrade para filtrar por promedio"
                });
            }

            return sendJson(res, 200, repo.listByGrade(data));
        });
    }

    if (url.startsWith("/students/") && method === "DELETE") {
        const id = parseInt(url.split("/")[2], 10);
        const deleted = repo.remove(id);

        if (deleted) {
            return sendJson(res, 200, deleted);
        }

        return sendJson(res, 404, { error: "Estudiante no encontrado" });
    }

    return sendJson(res, 404, { error: "Ruta no encontrada" });
});

server.listen(PORT, () => {
    console.log(`API corriendo en http://localhost:${PORT}`);
});
