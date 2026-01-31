import { Router } from "express";
import { creatauthor } from "./author.service.js";
const router=Router()


router.post("/author_collection", async(req,res)=>{
    const authormodel= await creatauthor(req.body)
    if(authormodel){
        res.json("created")
        return
    }res.json("not created")
})


export default router