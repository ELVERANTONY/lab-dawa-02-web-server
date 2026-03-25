let students = [
    {
        id: 1,
        name: "Elver",
        email: "elveR.cholan@tecsup.edu.pe",
        career: "Ingenieria de Sistemas",
        phone: "987654321",
        status: "activo",
        grade: 18
    },
    {
        id: 2,
        name: "Antony",
        email: "antony@tecsup.edu.pe",
        career: "Ingenieria de Software",
        phone: "987123456",
        status: "inactivo",
        grade: 14
    },
    {
        id: 3,
        name: "Cholan",
        email: "cholan@tecsup.edu.pe",
        career: "Arquitectura",
        phone: "999888777",
        status: "activo",
        grade: 16
    }
];

function getAll() {
    return students;
}

function getById(id) {
    return students.find(s => s.id === id);
}

function listByStatus(status) {
    return students.filter(s => s.status.toLowerCase() === String(status).toLowerCase());
}

function listByGrade(filters = {}) {
    const { grade, minGrade, maxGrade } = filters;

    return students.filter(student => {
        if (grade !== undefined) {
            return student.grade === Number(grade);
        }

        if (minGrade !== undefined && student.grade < Number(minGrade)) {
            return false;
        }

        if (maxGrade !== undefined && student.grade > Number(maxGrade)) {
            return false;
        }

        return true;
    });
}

function create(student) {
    const newStudent = {
        id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name: student.name,
        email: student.email,
        career: student.career,
        phone: student.phone,
        status: student.status || "activo",
        grade: student.grade ?? 0
    };

    students.push(newStudent);
    return newStudent;
}

function update(id, updateData) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students[index] = { ...students[index], ...updateData };
        return students[index];
    }
    return null;
}

function remove(id) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        return students.splice(index, 1)[0];
    }
    return null;
}

module.exports = { getAll, getById, listByStatus, listByGrade, create, update, remove };
