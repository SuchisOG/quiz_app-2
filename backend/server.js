const express = require ('express');
const mongoose = require ('mongoose');
const cors = require ('cors');
require('dotenv').config();
const questionRoutes=require('./routes/questionRoutes')


const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(
    process.env.MONGO_URI ||
      'mongodb+srv://barikron9:RonA71312@cluster0.6vasrko.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));


app.use('/api/questions', questionRoutes);


app.listen(3001, () => {
  console.log("Quiz server running at http://localhost:3001/");
});