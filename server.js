const express = require('express');
const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');


// Create Express app
const app = express();
const port = 5000;

//creare the api
app.use(express.json());

// Connect to MongoDB

async function dbconnect() {
    if (mongoose.connection.readyState >= 1) {  
        console.log('MongoDB done');
        return;
    }
    try {
        await mongoose.connect('mongodb://localhost:27017/micro');
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
}

dbconnect();

//author routes
const Author = require('./models/Author');
app.post('/api/authors', async (req, res) => {
    try {
      const { name } = req.body;
      if (!name || typeof name !== 'string' || name.trim() === '') {
            return res.status(400).json({ success: false, message: 'Name is required' });
        }
      const author = await Author.create({ name });
      res.status(201).json({ message: 'Author created successfully', author });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

//book routes
const Book = require('./models/Book');
app.post('/api/books', async (req, res) => {
    try {
        const { title, author } = req.body;
        if (!title || typeof title !== 'string' || title.trim() === '') {
            return res.status(400).json({ success: false, message: 'Title is required' });
        }
        if (!author || typeof author !== 'string' || author.trim() === '') {
            return res.status(400).json({ success: false, message: 'Author is required' });
        }
        const book = await Book.create({ title, author });
        res.status(201).json({ message: 'Book created successfully', book });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});


//GET /api/books → Use .populate('author') to show author details. 
app.get('/api/books', async (req, res) => {
    try {
        const books = await Book.find().populate('author', 'name'); // ← name فقط

        res.json({
            success: true,
            count: books.length,
            data: books
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});
















app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});