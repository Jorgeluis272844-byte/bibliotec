// Datos de prueba de BiblioTec (los ISBN son de ejemplo)
const categories = [
    { name: 'Novela', description: 'Narrativa de ficción en prosa' },
    { name: 'Ciencia', description: 'Divulgación científica y libros de texto de ciencias' },
    { name: 'Historia', description: 'Historia de México y del mundo' },
    { name: 'Programación', description: 'Desarrollo de software y lenguajes de programación' },
    { name: 'Matemáticas', description: 'Álgebra, cálculo, estadística y más' },
    { name: 'Poesía', description: 'Antologías y obras poéticas' },
];

// category se refiere al nombre; el seed lo cambia por el _id real
const books = [
    { title: 'Pedro Páramo', author: 'Juan Rulfo', isbn: '978-607-001-001-1', publishedYear: 1955, category: 'Novela', totalCopies: 4, description: 'Juan Preciado viaja a Comala en busca de su padre.' },
    { title: 'Cien años de soledad', author: 'Gabriel García Márquez', isbn: '978-607-001-002-8', publishedYear: 1967, category: 'Novela', totalCopies: 3, description: 'La historia de la familia Buendía en Macondo.' },
    { title: 'El llano en llamas', author: 'Juan Rulfo', isbn: '978-607-001-003-5', publishedYear: 1953, category: 'Novela', totalCopies: 2 },
    { title: 'Don Quijote de la Mancha', author: 'Miguel de Cervantes', isbn: '978-607-001-004-2', publishedYear: 1605, category: 'Novela', totalCopies: 2 },
    { title: 'Como agua para chocolate', author: 'Laura Esquivel', isbn: '978-607-001-005-9', publishedYear: 1989, category: 'Novela', totalCopies: 3 },
    { title: 'Breve historia del tiempo', author: 'Stephen Hawking', isbn: '978-607-002-001-0', publishedYear: 1988, category: 'Ciencia', totalCopies: 2, description: 'Del big bang a los agujeros negros.' },
    { title: 'Cosmos', author: 'Carl Sagan', isbn: '978-607-002-002-7', publishedYear: 1980, category: 'Ciencia', totalCopies: 3 },
    { title: 'El origen de las especies', author: 'Charles Darwin', isbn: '978-607-002-003-4', publishedYear: 1859, category: 'Ciencia', totalCopies: 1 },
    { title: 'Visión de los vencidos', author: 'Miguel León-Portilla', isbn: '978-607-003-001-9', publishedYear: 1959, category: 'Historia', totalCopies: 3 },
    { title: 'Historia mínima de México', author: 'Daniel Cosío Villegas', isbn: '978-607-003-002-6', publishedYear: 1973, category: 'Historia', totalCopies: 4 },
    { title: 'Sapiens: de animales a dioses', author: 'Yuval Noah Harari', isbn: '978-607-003-003-3', publishedYear: 2011, category: 'Historia', totalCopies: 2 },
    { title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-607-004-001-8', publishedYear: 2008, category: 'Programación', totalCopies: 2, description: 'Buenas prácticas para escribir código legible.' },
    { title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', isbn: '978-607-004-002-5', publishedYear: 2008, category: 'Programación', totalCopies: 2 },
    { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', isbn: '978-607-004-003-2', publishedYear: 2018, category: 'Programación', totalCopies: 3 },
    { title: 'Introducción a los algoritmos', author: 'Thomas H. Cormen', isbn: '978-607-004-004-9', publishedYear: 2009, category: 'Programación', totalCopies: 1 },
    { title: 'Cálculo de una variable', author: 'James Stewart', isbn: '978-607-005-001-7', publishedYear: 2012, category: 'Matemáticas', totalCopies: 5 },
    { title: 'Álgebra', author: 'Aurelio Baldor', isbn: '978-607-005-002-4', publishedYear: 1941, category: 'Matemáticas', totalCopies: 6 },
    { title: 'Probabilidad y estadística', author: 'Ronald E. Walpole', isbn: '978-607-005-003-1', publishedYear: 2012, category: 'Matemáticas', totalCopies: 2 },
    { title: 'Piedra de sol', author: 'Octavio Paz', isbn: '978-607-006-001-6', publishedYear: 1957, category: 'Poesía', totalCopies: 2 },
    { title: 'Veinte poemas de amor y una canción desesperada', author: 'Pablo Neruda', isbn: '978-607-006-002-3', publishedYear: 1924, category: 'Poesía', totalCopies: 2 },
];

const users = [
    { name: 'Administrador BiblioTec', email: 'admin@bibliotec.com', password: 'Admin123', role: 'admin' },
    { name: 'Laura Méndez', email: 'laura@bibliotec.com', password: 'Lector123', role: 'lector' },
    { name: 'Carlos Ramírez', email: 'carlos@bibliotec.com', password: 'Lector123', role: 'lector' },
    { name: 'Sofía Torres', email: 'sofia@bibliotec.com', password: 'Lector123', role: 'lector' },
];

// daysFromNow negativo = fecha en el pasado (sirve para tener préstamos vencidos)
const loans = [
    { book: 'Pedro Páramo', user: 'laura@bibliotec.com', loanDays: -5, dueDays: 9, returned: false },
    { book: 'Clean Code', user: 'carlos@bibliotec.com', loanDays: -3, dueDays: 11, returned: false },
    { book: 'Clean Code', user: 'sofia@bibliotec.com', loanDays: -2, dueDays: 12, returned: false },
    { book: 'Cosmos', user: 'sofia@bibliotec.com', loanDays: -20, dueDays: -6, returned: false },
    { book: 'El origen de las especies', user: 'carlos@bibliotec.com', loanDays: -18, dueDays: -4, returned: false },
    { book: 'Cien años de soledad', user: 'laura@bibliotec.com', loanDays: -30, dueDays: -16, returned: true },
    { book: 'Álgebra', user: 'carlos@bibliotec.com', loanDays: -25, dueDays: -11, returned: true },
    { book: 'Pedro Páramo', user: 'sofia@bibliotec.com', loanDays: -40, dueDays: -26, returned: true },
];

module.exports = { categories, books, users, loans };
