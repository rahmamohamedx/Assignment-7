import { MongoClient } from "mongodb";

  const uri = 'mongodb://localhost:27017';
  const client = new MongoClient(uri);
 export const db= client.db("library")

 export const databaseconnection=async()=>{
    await client.connect()
    .then(()=>{
        console.log("conected")
    }).catch((err)=>{
        console.log(err)
    })
 }