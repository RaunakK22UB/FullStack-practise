const express = require('express')

const router = express.Router();

const  {deleteBook,updateBook,getBookById,getAllBooks,addBook} = require('../controllers/controller')

router.get('/',getAllBooks);
router.get('/:id',getBookById)
router.post('/add',addBook);
router.put('/:id',updateBook);
router.delete('/:id',deleteBook);

module.exports = router