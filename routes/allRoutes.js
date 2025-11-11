const express = require("express");
const router = express.Router();

var moment = require("moment");
const User = require("../models/customerSchema");
const userController = require("../controller/userController");

router.get("/", userController.user_index_get);

//هنا مكان ال get requests بتاع ال id الواحد

router.get("/user/add.html", userController.user_add_get);

router.get("/edit/:_id", userController.user_edit_get);

router.get("/user/search.html", userController.user_search_get);

router.get("/view/:id", userController.user_view_get);

//هنا مكان ال get requests

router.post("/", userController.user_index_post);

router.post("/search", userController.user_search_post);

//هنا مكان ال delete requests
router.delete("/edit/:_id", userController.user_edit_delet);

//هنا مكان ال put requests
router.put("/edit/:_id", userController.user_edit_put);

module.exports = router;
