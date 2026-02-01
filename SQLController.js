const { mysqlPromise } = require('./db');

// 1. CREATE
exports.createProduct = async (req, res) => {
    try {
        const { name, price, category, inStock } = req.body;
        const sql = 'INSERT INTO products (name, price, category, inStock) VALUES (?, ?, ?, ?)';
        
        // Execute query
        const [result] = await mysqlPromise.execute(sql, [name, price, category, inStock || true]);
        
        res.status(201).json({ id: result.insertId, name, price, category, inStock });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 2. READ ALL
exports.getAllProducts = async (req, res) => {
    try {
        const [rows] = await mysqlPromise.execute('SELECT * FROM products');
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 3. READ ONE
exports.getProductById = async (req, res) => {
    try {
        const [rows] = await mysqlPromise.execute('SELECT * FROM products WHERE id = ?', [req.params.id]);
        
        if (rows.length === 0) return res.status(404).json({ message: 'Product not found' });
        
        res.status(200).json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 4. UPDATE
exports.updateProduct = async (req, res) => {
    try {
        const { name, price, category, inStock } = req.body;
        const sql = 'UPDATE products SET name = ?, price = ?, category = ?, inStock = ? WHERE id = ?';
        
        await mysqlPromise.execute(sql, [name, price, category, inStock, req.params.id]);
        
        res.status(200).json({ message: 'Product updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 5. DELETE
exports.deleteProduct = async (req, res) => {
    try {
        await mysqlPromise.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
        res.status(200).json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};