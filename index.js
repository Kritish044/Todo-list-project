import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
let tasks = [];

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.static("views"));

app.use(express.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.render("index.ejs", {
        tasks:tasks
    });
})

app.post("/add", (req,res)=>{
    var newTask = req.body.task;
    tasks.push(newTask);
    res.redirect("/");
})

app.listen(port , ()=>{
    console.log(`Server is running on localhost ${port}`);
})

