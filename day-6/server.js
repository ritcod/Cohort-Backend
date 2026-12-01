const app = require('./src/app');
const mongoose = require("mongoose")

function connectToDb(){
    mongoose.connect("mongodb+srv://Ritesh:xnoL711l3ZGyuQS5@cluster0.dbkeqw0.mongodb.net/day-6")
    .then(()=>{
        console.log("Connected to Database");
    })
}

connectToDb();

app.listen(3000, ()=>{
    console.log("server is running on port 3000")
})