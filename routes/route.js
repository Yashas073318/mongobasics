import express from 'express';
import BookController from '../controllers/controller.js';

const router = express.Router();

router.post('/books', BookController.insertBook);
router.get('/books/:id', BookController.getBook);
router.get('/books', BookController.getBooks);
router.patch('/books/:id', BookController.updateBook);
router.delete('/books/:id', BookController.deleteBook);

export default router;
