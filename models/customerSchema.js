//الاكواد دي خاصه ب bd
const mongoose = require("mongoose");
const Scehma = mongoose.Schema;

//هنا بعرف الاschema
const userSchema = new Scehma({
  fristName: String,
  lastName: String,
  email: String,
  phoneNumber: String,
  age: Number,
  country: String,
  gander: String,
}, { timestamps: true });
const User = mongoose.model("customer", userSchema);
//هنا بصدر الملف لapp.js
module.exports = User;
