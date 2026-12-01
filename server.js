import express from "express"

import { connectDB } from "./db.js";

const app =express();

app.get("/",(req,res)=>{
    res.send("hi")
})

const startServer = async () => {
    await connectDB();

    app.listen(3000, () => {
        console.log("running");
    });
};

startServer();