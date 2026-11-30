require("dotenv").config(); // first line of the file

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const UserModel = require("./models/Users");
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8001
//connect to mongoDB
mongoose
  .connect(process.env.MONGO_URL)
  .then((e) => console.log("MongoDB Connected"));

app.get("/", (req, res) => {
  UserModel.find({})
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});
//fetch user id for update user
app.get("/getUser/:id", (req, res) => {
  UserModel.findById(req.params.id)
    .then((user) => res.json(user))
    .catch((err) => res.status(500).json(err));
});

// register route for UpdateUser
app.put("/updateUser/:id", (req, res) => {
  const id = req.params.id;
  UserModel.findByIdAndUpdate(
    { _id: id },
    { name: req.body.name, 
      email: req.body.email, 
      age: req.body.age },
  )
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

app.delete("/deleteUser/:id", (req, res) =>{
  const id = req.params.id;
  UserModel.findByIdAndDelete({_id: id})
  .then(deletedUser => res.json(deletedUser))
  .catch(err => res.json(err))
})

//make (REST) api
app.post("/createUser", (req, res) => {
  UserModel.create(req.body)
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

app.listen(PORT, () => {
  console.log("Server is Running");
});
