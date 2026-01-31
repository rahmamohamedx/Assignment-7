import { Router } from "express";
import { aggregateJoinBooksLogs, booksAfter2000, breakGenres, creatbook, creatindex, deleteBooks, excludingGenres,
 findBookByTitle, findBooksByGenre, findBooksByYear, findBooksWithIntegerYear,
 insertBook, insertManyBooks, selctionField, skipLimitBooks, updateBookYear } from "./book.service.js";
const router=Router()


router.post("/book_collection", async(req,res)=>{
    const bookmodel= await creatbook()
    if(bookmodel){
        res.json("created")
        return
    }res.json("not created")
})

router.post("/book_index",async(req,res)=>{
    const indexTitle= await creatindex()
    if(indexTitle){
        res.json(indexTitle)
        return
    }res.json("faild")
})

router.post("/add_book", async(req,res)=>{
    const bookdata= await insertBook(req.body)
    if(bookdata){
        res.json({message:"book added", bookdata})
        return
    }res.json("book exist")
})

router.post("/add_books",async (req,res)=>{
    const booksdata= await insertManyBooks(req.body)
    if(booksdata){
        res.json({message:"books added", booksdata})
        return
    }res.json("books exist")
})

router.patch("/update_year/:title", async(req,res)=>{
    let{title}= req.params
    let {newyear}= req.body
    const updatedyear= await updateBookYear(title, newyear)
        if(updatedyear.modifiedCount>0){
        res.json({message:"year updated", updatedyear})
        return
    }res.json("faild to update")
})

router.get("/get_book_by_title", async(req,res)=>{
    let {title}= req.query
    const booktitle= await findBookByTitle(title)
      if(booktitle){
        res.json({message:"book found", booktitle})
        return
    }res.json("book cant be found")

})

router.get("/get_books_year", async(req,res)=>{
    let {from, to}= req.query
    const books= await findBooksByYear(from, to)
      if(books.length>0){
        res.json({message:"book found", books})
        return
    }res.json("book cant be found")

})

router.get("/get_books_genre", async(req,res)=>{
    let {genre}= req.query
    const books= await findBooksByGenre(genre)
      if(books.length>0){
        res.json({message:"books found", books})
        return
    }res.json("books cant be found")

})

router.get("/skip_book", async(req,res)=>{
    const books= await skipLimitBooks()
      if(books.length>0){
        res.json({message:"books in ordere", books})
        return
    }res.json("books cant be found")

})

router.get("/book_int", async(req,res)=>{
    const books= await findBooksWithIntegerYear()
      if(books.length>0){
        res.json({message:"books found", books})
        return
    }res.json("books cant be found")

})

router.get("/exclude_books",async(req,res)=>{
    const books= await excludingGenres()
      if(books.length>0){
        res.json({message:"books found", books})
        return
    }res.json("books cant be found")
})

router.delete("/delete_books_by_year",async(req,res)=>{
    let{year}=req.query
     const books= await deleteBooks(year)
      if(books){
        res.json({message:"books deleted", books})
        return
    }res.json("books cant be found")  
})

router.get("/book_after_2000", async(req,res)=>{
    const books= await booksAfter2000()
      if(books.length>0){
        res.json({message:"books found", books})
        return
    }res.json("books cant be found")

})

router.get("/book_field", async(req,res)=>{
    const books= await selctionField()
      if(books.length>0){
        res.json({message:"books found", books})
        return
    }res.json("books cant be found")

})

router.get("/breaking_genre", async(req,res)=>{
    const books= await breakGenres()
      if(books.length>0){
        res.json({message:"books found", books})
        return
    }res.json("books cant be found")

})

router.get("/join_books", async(req,res)=>{
    const books= await aggregateJoinBooksLogs()
      if(books.length>0){
        res.json({message:"books found", books})
        return
    }res.json("books cant be found")

})

export default router