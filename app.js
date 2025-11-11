const express = require("express");
const app = express();
//كود الارسال بتاع form
app.use(express.urlencoded({ extended: true }));
const path = require("path");
const mongoose = require("mongoose");
const allRoutes = require("./routes/allRoutes.js");

app.set("view engine", "ejs");
var methodOverride = require("method-override");
app.use(methodOverride("_method"));
// علشان الموقع يكون عام للكل الناس
const port = process.env.PORT||3000;

//اكواد الlivereload
const livereload = require("livereload");
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, "public"));
const connectLivereload = require("connect-livereload");
app.use(connectLivereload());

liveReloadServer.server.once("connection", () => {
  setTimeout(() => {
    liveReloadServer.refresh("/");
  }, 100);
});

/* السطر اللي تحت دا علشان يقدر يشوف ملف css وكمان السطر بتاع path تبعه
 */

app.use(express.static("public"));

//هنا مكان ال get requests

//هنا بربط الbd مع الاب
mongoose
  .connect(
    "mongodb+srv://mahmoudawad:01152889375@cluster0.g4nkvuu.mongodb.net/all-data?appName=Cluster0"
  )
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}/`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

app.use( allRoutes);
