import express from "express"
import { databaseconnection } from "../database/connection.js"
import bookrouter from "./modules/books/books.controller.js"
import authorrouter from "./modules/author/author.controller.js"
import logrouter from "./modules/logs/logs.controller.js"

export const bootstrap=async()=>{
    const app=express()
    app.use(express.json())
    await databaseconnection()
    app.use("/books", bookrouter)
    app.use("/authors", authorrouter)
    app.use("/logs", logrouter)


app.listen(3000,()=>{
    console.log("server is working")
})
}