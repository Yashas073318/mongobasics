import express from 'express';
import Book from '../models/model.js';

const router = express.Router();

class BookController{
    async insertBook(req, res){
    try{
        const book = new Book(req.body);
        const addedBook = await book.save();
        res.status(200).json(addedBook);
    }
    catch(error){
        res.status(500).json({message: 'Error inserting the book', error: error.message});
    }
    }

    async getBook(req, res){
        try{
            const book = await book.findById(req.params.id);
            if(!book){
                res.status(404).json({message: 'Book not found', id: req.params.id});
            }
        }
        catch(Error){
            res.status(500).json({message: 'Error fetching the book', error: error.message});
        }
    }

    async getBooks(req, res){
        try{
            const books = await Book.find();
            res.status(200).json(books);
        }
        catch(error){
            res.status(500).json({message: 'Error fetching books', error: error.message});
        }
    }

    async updateBook(req, res){
        try{
            const book_detail = req.body;
            const book = await Book.findByIdAndUpdate( req.body.id, book_detail, {new: true});
            if(!book){
                res.status(400).json({message: 'Book not found', id: req.body.id});
            }
            res.status(200).json(book);
        }
        catch(error){
        res.status(500).json({message: 'Error updating the book', error: error.message});
        }
    }

    async deleteBook(req, res){
        try{
            await Book.findByIdAndDelete(req.params.id);
            if(!book){
                res.status(404).json({message: 'Book not found', id: req.params.id});
            }
            res.status(200).json({message: 'Book deleted successfully', id: req.params.id});
        }
        catch(error){
            res.status(500).json({message: 'Error deleting the book', error: error.message});
        }
    }
}

export default new BookController();
