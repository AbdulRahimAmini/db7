
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

// model
const Orphan = mongoose.model("Orphan", new mongoose.Schema({
 name:String,
 age:Number,
 gender:String
}));

// API
app.get("/api/orphans", async (req,res)=>{
 res.json(await Orphan.find());
});

app.post("/api/orphans", async (req,res)=>{
 const d=new Orphan(req.body);
 await d.save();
 res.json(d);
});

// ROOT FIX (IMPORTANT)
app.get("/", (req,res)=>{
 res.sendFile(process.cwd()+"/client/index.html");
});

// serve static
app.use("/client", express.static("client"));

// fallback
app.get("*",(req,res)=>{
 res.redirect("/");
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>app.listen(process.env.PORT||10000))
.catch(e=>console.log(e));
