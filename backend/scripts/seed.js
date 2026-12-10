// Carga datos de prueba: npm run seed
// OJO: borra lo que haya en las colecciones antes de insertar.
require('dotenv').config({ quiet: true });
const { connectDatabase, disconnectDatabase } = require('../config/database');
const Category = require('../models/Category');
const Book = require('../models/Book');
const User = require('../models/User');
const Loan = require('../models/Loan');
const data = require('./seedData');

const DAY = 24 * 60 * 60 * 1000;
const daysFromNow = (days) => new Date(Date.now() + days * DAY);

async function seed() {
    await connectDatabase();

    await Promise.all([Loan.deleteMany(), Book.deleteMany(), Category.deleteMany(), User.deleteMany()]);
    console.log('Colecciones limpias');

    const categories = await Category.insertMany(data.categories);
    const categoryId = new Map(categories.map((c) => [c.name, c._id]));

    const books = await Book.insertMany(
        data.books.map((b) => ({ ...b, category: categoryId.get(b.category), availableCopies: b.totalCopies }))
    );
    const bookByTitle = new Map(books.map((b) => [b.title, b]));

    // create() uno por uno para que se ejecute el hook que cifra la contraseña
    const users = [];
    for (const u of data.users) users.push(await User.create(u));
    const userByEmail = new Map(users.map((u) => [u.email, u]));

    for (const l of data.loans) {
        const book = bookByTitle.get(l.book);
        await Loan.create({
            book: book._id,
            user: userByEmail.get(l.user)._id,
            loanDate: daysFromNow(l.loanDays),
            dueDate: daysFromNow(l.dueDays),
            status: l.returned ? 'devuelto' : 'activo',
            returnDate: l.returned ? daysFromNow(l.dueDays - 1) : null,
        });

        // Los préstamos activos descuentan un ejemplar, igual que en la API
        if (!l.returned) {
            await Book.updateOne({ _id: book._id }, { $inc: { availableCopies: -1 } });
        }
    }

    console.log(`Insertados: ${categories.length} categorías, ${books.length} libros, ${users.length} usuarios, ${data.loans.length} préstamos`);
    console.log('Admin de prueba -> admin@bibliotec.com / Admin123');
}

seed()
    .catch((error) => {
        console.error('Error al cargar los datos semilla:', error.message);
        process.exitCode = 1;
    })
    .finally(disconnectDatabase);
