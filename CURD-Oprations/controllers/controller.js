const book = require('../model/book');


// create the books
async function addBook(req,res){
    try{
          const bookData = req.body;
          if(!bookData){
               res.message("Provide all the data!!")
          }

          const createdBook = await book.create(bookData);
          if(createdBook){
            res.status(201).json({message:"New Book is added!!",data:createdBook})

          }

    }
    catch(e){
        console.log(e)
        res.status(500).json({message:"Internal server Error !!"})
    }
      

}

// getAllBooks

async function getAllBooks(req,res){
   try{
        
          const createdBook = await book.find({});
          if(createdBook){
            res.status(200).json({message:"All the Book collection!!",data:createdBook})

          }

    }
    catch(e){
        console.log(e)
        res.status(500).json({message:"Internal server Error !!"})
    }
      
}

// getByID
async function getBookById(req,res){
   try{
          const BookID = req.params.id
          const createdBook = await book.findById(BookID);
        if(!createdBook){
               res.json({message:"No Book found"})
        }
          if(createdBook){
            res.status(200).json({message:"Book found!!",data:createdBook})

          }

    }
    catch(e){
        console.log(e)
        res.status(500).json({message:"Internal server Error !!"});
    }
      
}

// update the Book
async function updateBook(req,res){
   try{   
        const newData = req.body;
          const BookID = req.params.id
          const createdBook = await book.findByIdAndUpdate(
            BookID,
            newData,{new:true}
        );
        if(!createdBook){
               res.json({message:"No Book found"})
        }
          if(createdBook){
            res.status(200).json({message:"Book is updated!!",data:createdBook})

          }

    }
    catch(e){
        console.log(e)
        res.status(500).json({message:"Internal server Error !!"});
    }
      
}


//-------------Delete the book
async function deleteBook(req,res){
   try{   
          const BookID = req.params.id
          const createdBook = await book.findByIdAndDelete(
            BookID
        );
        if(!createdBook){
               res.json({message:"No Book found"})
        }
    
            res.status(200).json({message:"Book is deleted!!"})

          

    }
    catch(e){
        console.log(e)
        res.status(500).json({message:"Internal server Error !!"});
    }
      
}


module.exports = {deleteBook,updateBook,getBookById,getAllBooks,addBook};