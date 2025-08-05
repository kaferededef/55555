const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 4000;

const mongoURL = "mongodb+srv://adityakauthkar62:adit@cluster.0i4bidw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
mongoose.connect(mongoURL)
.then(() => {
  console.log("MongoDB Connected!");
})
.catch((err) => {
  console.error("MongoDB Connection Error!")
});

app.use(express.json());

const userRoutes = require("./routes/userRoutes");
app.use("/api",userRoutes);

app.get("/",(req,res)=>{
  res.send("API is working Fine");
})
app.listen(PORT, () => {
  console.log("hello Server running on http://localhost:"+PORT);
});