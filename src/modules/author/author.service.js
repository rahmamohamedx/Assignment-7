import { db } from "../../../database/connection.js";

export const creatauthor= async(data)=>{
    try{
            const authordata= await db.collection("authors").insertOne(data)
    return authordata
    }catch(err){
        console.log (err)
    }


}