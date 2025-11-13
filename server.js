const express = require("express");
const mongoose = require("mongoose");
const foodRouter = require("./routes/foodRouter.js");

const app = express();
app.use(express.json());
app.use(express.static('public'));

// 🔗 Thay <username> <password> <cluster> <dbname> theo Atlas của bạn
mongoose.connect("mongodb+srv://root:12345@baitap-clounding.ufg3kdq.mongodb.net/?appName=baitap-clounding", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
);

app.use(foodRouter);

app.listen(3000, () => {
  console.log("✅ Server is running on port 3000");
});
