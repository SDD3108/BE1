// import {sum,calculate,multiply} from "./math.js";
// import fs from "node:fs"


// const username = "damir"
// const sayHello = (name)=>{
//     console.log(`Hello ${name}!`);
//     console.log(`5 + 10 = ${sum(5,10)}`);
// }
// sayHello(username);

// const data = JSON.parse(fs.readFileSync("data.json","utf8"));
// data.forEach(user => {
//     console.log(user.name);
// });

import express from "express";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
const client = new MongoClient(process.env.MONGO_URI);
await client.connect();

console.log("test");

const db = client.db("nosql_course");
const users = db.collection("users");
const usersData = await users.find().toArray();


console.log("test1");
usersData.forEach(element => {
    console.log(element);
});

app.get("/users",async(request,respond)=>{
    const data = await users.find().toArray();
    respond.json(data);
});

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});