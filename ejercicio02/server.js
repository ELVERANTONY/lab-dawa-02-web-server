const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

const server = http.createServer((req, res) => {

    // 🟩 HOME
    if (req.url === "/") {

        const filePath = path.join(__dirname, "views", "home.hbs");

        fs.readFile(filePath, "utf8", (err, templateData) => {
            if (err) {
                res.statusCode = 500;
                return res.end("Error interno del servidor");
            }

            const template = handlebars.compile(templateData);

            const data = {
                title: "Servidor con Handlebars",
                welcomeMessage: "Bienvenido al laboratorio de Node.js",
                day: new Date().toLocaleDateString("es-PE"),
                students: ["Elver", "Antony", "Ana", "Luis", "Pedro", "María"],
            };

            const html = template(data);

            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
        });
    }

    // 🟨 ABOUT
    else if (req.url === "/about") {

        const filePath = path.join(__dirname, "views", "about.hbs");

        fs.readFile(filePath, "utf8", (err, templateData) => {
            if (err) {
                res.statusCode = 500;
                return res.end("Error interno del servidor");
            }

            const template = handlebars.compile(templateData);

            const data = {
                course: "Desarrollo de Aplicaciones Web Avanzado",
                teacher: "Ricardo Coello",
                date: new Date().toLocaleDateString("es-PE")
            };

            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(template(data));
        });
    }

    // STUDENTS
    else if (req.url === "/students") {

        const filePath = path.join(__dirname, "views", "students.hbs");

        fs.readFile(filePath, "utf8", (err, templateData) => {
            if (err) {
                res.statusCode = 500;
                return res.end("Error interno del servidor");
            }

            const template = handlebars.compile(templateData);

            const data = {
                students: [
                    { name: "Antony", grade: 18, aprobado: true },
                    { name: "Luis", grade: 12, aprobado: false },
                    { name: "Maria", grade: 16, aprobado: true },
                    { name: "Elver", grade: 10, aprobado: false }
                ]
            };

            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(template(data));
        });
    }

    // 404
    else {
        res.statusCode = 404;
        res.end("<h1>404 - Página no encontrada</h1>");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});