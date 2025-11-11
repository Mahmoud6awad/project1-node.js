const User = require("../models/customerSchema");
var moment = require("moment");

//هنا مكان ال controller functions
//خدنا ال function من all routes وحطيناها هنا وبعد كدا استدعيناها هناك
const user_index_get = (req, res) => {
  console.log("-------------------------------------------------------");

  // .lean() دي بتخلي الداتا اللي بجيبها من المونقوسوفت تبقي ابسط واسرع في الرندر
  User.find()
    .lean()
    .then((result) => {
      res.render("index", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_edit_get = (req, res) => {
  User.findById(req.params._id)

    .then((result) => {
      //obj:resultهنا عملناها متغير علشان في صفحه الview نعمل obj.fristName ونقدر نوصل للاسم المتغير في كله وهكذا مع كله بقي
      res.render("user/edit", { obj: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_view_get = (req, res) => {
  // الكود اللي تحت دا عباره عن ان انا حطيت ال id كا متغير و req.paramsهيا اللي بتجيبه بدل ما احط في كل واده ال id بتاعها
  User.findById(req.params.id)
    .then((result) => {
      //obj:resultهنا عملناها متغير علشان في صفحه الview نعمل obj.fristName ونقدر نوصل للاسم المتغير في كله وهكذا مع كله بقي
      res.render("user/view", { obj: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_search_get = (req, res) => {
  res.render("user/search", {});
};

const user_index_post = (req, res) => {
  User.create(req.body)
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_search_post = (req, res) => {
  const research = req.body.research.trim();
  User.find({
    $or: [
      { fristName: { $regex: research, $options: "i" } },
      { lastName: { $regex: research, $options: "i" } },
    ],
  })
    .then((result) => {
      // دلوقتي هترجع array بالنتائج المتطابقة
      res.render("user/search", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_edit_delet = (req, res) => {
  User.findByIdAndDelete(req.params._id)
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_edit_put = (req, res) => {
  console.log(req.body);
  User.findByIdAndUpdate(req.params._id, req.body)
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_add_get = (req, res) => {
  res.render("user/add", {});
};
module.exports = { user_index_get, user_edit_get, user_view_get, user_search_get, user_index_post, user_search_post, user_edit_delet, user_edit_put, user_add_get};
