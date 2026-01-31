import { db } from "../../../database/connection.js";

export const creatcapped = async () => {
  try {
    const logsdata= await db.createCollection("logs", {
      capped: true,
      size: 1024 * 1024  
    });
     return logsdata
  } catch (err) {
    console.log(err);
  }
};

export const insertLog = async (data) => {
  try {
    const logsdata = await db.collection("logs").insertOne(data);
    return logsdata;
  } catch (err) {
    console.log(err);
   }
};