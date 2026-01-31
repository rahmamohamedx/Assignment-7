import { db } from "../../../database/connection.js";

export const creatbook= async()=>{
    
   const bookmodel=await db.collection("books",{
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: {
              bsonType: "string",
              minLength: 3,
              description: "title must be a non-empty string"
            }
          }
        }
      }
    })
    return bookmodel
}

export const creatindex= async () => {
  try {
    const index = await db.collection("books").createIndex({ title: 1 });  
    return index;
  } catch (err) {
    console.log(err);
  }
};

export const insertBook = async (data) => {
  try {
    const bookdata = await db.collection("books").insertOne(data);
    return bookdata;
  } catch (err) {
    console.log(err);

  }
};

export const insertManyBooks = async (data) => {
  try {
    const databooks = await db.collection("books").insertMany(data);
    return databooks;
  } catch (err) {
    console.log(err);
  }
};

export const updateBookYear = async (title, newyear) => {
  try {
    const updatedbook = await db.collection("books").updateOne(
      { title: title },          
      { $set: { year: newyear } } 
    );
    return updatedbook; 
  } catch (err) {
    console.log(err);
  }
};

export const findBookByTitle = async (title) => {
  try {
    const book = await db.collection("books").findOne({ title: title });
    return book; 
  } catch (err) {
    console.log(err);
  }
}


export const findBooksByYear= async (from, to) => {
  try {
    const books = await db.collection("books").find({ year: { $gte: Number(from), $lte: Number(to)  } }).toArray();   
    return books;
  } catch (err) {
    console.log(err);
  }
};


export const findBooksByGenre = async (genre) => {
  try {
    const books = await db.collection("books").find({ genre: { $regex: genre, $options: "i" }}).toArray();
    return books;
  } catch (err) {
    console.log(err);
  }
};

export const skipLimitBooks = async () => {
  try {
    const books = await db.collection("books").find({}).sort({ year: -1 }) .skip(2).limit(3).toArray();
   return books;
  } catch (err) {
    console.log(err);
  }
};

export const findBooksWithIntegerYear = async () => {
  try {
    const books = await db.collection("books").find({ year: { $type: "int" } }).toArray();
    return books;
  } catch (err) {
    console.log(err);
  }

}

export const excludingGenres = async () => {
  try {
    const books = await db.collection("books").find({genre: { $nin: ["horror", "science fiction"] }}).toArray();
    return books;
  } catch (err) {
    console.log(err);
  }
};

export const deleteBooks = async (year) => {
  try {
    const books = await db.collection("books").deleteMany({ year: { $lt: Number(year) } });
    return books;
  } catch (err) {
    console.log(err)
  }
};

export const booksAfter2000 = async () => {
  try {
    const books = await db.collection("books").aggregate([
      {
        $match: { year: { $gt: 2000 } }
      },
      {
        $sort: { year: -1 }
      }
    ]).toArray();
    return books;
  } catch (err) {
    console.log(err);
  }
};


export const selctionField = async () => {
  try {
    const books = await db.collection("books").aggregate([
      {
        $match: { year: { $gt: 2000 } }
      },
      {
        $project: {
          _id: 0,        
          genre: 0
        }
      }
    ]).toArray();
    return books;
  } catch (err) {
    console.log(err);
  }
};

export const breakGenres = async () => {
  try {
    const books = await db.collection("books").aggregate([
      {
        $unwind: "$genre"
      }
    ]).toArray();
    return books;
  } catch (err) {
    console.log(err);
  }
};


export const aggregateJoinBooksLogs = async () => {
  try {
     const books = await db.collection("books").aggregate([
      {
        $lookup: {
          from: "logs",
          let: { bookId: { $toString: "$_id" } },
          pipeline: [
            { $match: { $expr: { $eq: ["$book_id", "$$bookId"] } } },
            { $project: { _id: 0, action: 1 } } 
          ],
          as: "logs"
        }
      },
      {
        $project: {
          _id: 0,
          logs: 1,
          "book details": { title: "$title", author: "$author", year: "$year" }
        }
      }
    ]).toArray();

    return books;
  } catch (err) {
    console.log(err);
  }
};