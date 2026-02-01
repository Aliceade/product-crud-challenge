const express = require('express');
const { connectMongo } = require('./db');
const nosqlController = require('./NoSQLController');
const sqlController = require('./SQLController');

const app = express();
app.use(express.json());

// Connect to MongoDB
connectMongo();

// --- ROUTES ---

// 1. MongoDB Routes (NoSQL)
const mongoRouter = express.Router();
mongoRouter.post('/', nosqlController.createProduct);
mongoRouter.get('/', nosqlController.getAllProducts);
mongoRouter.get('/:id', nosqlController.getProductById);
mongoRouter.put('/:id', nosqlController.updateProduct);
mongoRouter.delete('/:id', nosqlController.deleteProduct);

app.use('/api/nosql/products', mongoRouter);


// 2. MySQL Routes (SQL)
const sqlRouter = express.Router();
sqlRouter.post('/', sqlController.createProduct);
sqlRouter.get('/', sqlController.getAllProducts);
sqlRouter.get('/:id', sqlController.getProductById);
sqlRouter.put('/:id', sqlController.updateProduct);
sqlRouter.delete('/:id', sqlController.deleteProduct);

app.use('/api/sql/products', sqlRouter);


// Start Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`MongoDB Routes: http://localhost:${PORT}/api/nosql/products`);
    console.log(`MySQL Routes:   http://localhost:${PORT}/api/sql/products`);
});