import { Router } from "express";
import { creatcapped, insertLog } from "./logs.service.js";
const router=Router()



router.post("/creat_logs", async(req,res)=>{
    const cappedlogs= await creatcapped()
    if (cappedlogs){
        res.json("created")
        return
    }res.json("colllection already exist")
})


router.post("/add_log",async(req,res)=>{
    const logsdata= await insertLog(req.body)
        if(logsdata){
        res.json({message:"log added", logsdata})
        return
    }res.json("log exist")
})

export default router