// Carga datos de prueba: npm run seed
// OJO: borra lo que haya en las colecciones antes de insertar.
require('dotenv').config({ quiet: true });
const { connectDatabase, disconnectDatabase } = require('../config/database');
const Category = require('../models/Category');
const Book = require('../models/Book');
const User = require('../models/User');
const data = require('./seedData');

async function seed() {
    await connectDatabase();

    await Promise.all([Book.deleteMany(), Category.deleteMany(), User.deleteMany()]);
    console.log('Colecciones limpias');

    const categories = await Category.insertMany(data.categories);
    const categoryId = new Map(categories.map((c) => [c.name, c._id]));

    const books = await Book.insertMany(
        data.books.map((b) => ({ ...b, category: categoryId.get(b.category), availableCopies: b.totalCopies }))
    );
    // create() uno por uno para que se ejecute el hook que cifra la contraseña
    const users = [];
    for (const u of data.users) users.push(await User.create(u));
    console.log(`Insertados: ${categories.length} categorías, ${books.length} libros, ${users.length} usuarios`);
    console.log('Admin de prueba -> admin@bibliotec.com / Admin123');
}

seed()
    .catch((error) => {
        console.error('Error al cargar los datos semilla:', error.message);
        process.exitCode = 1;
    })
    .finally(disconnectDatabase);
