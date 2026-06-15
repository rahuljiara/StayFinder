const mongoose = require('mongoose')

const HomeModel = require("../models/HomeModel");
const UserModel = require('../models/UserModel');



// About page
exports.getAbout = (req, res, next) => {
  res.render("store/about", {
    pageTitle: "stayFinder | about-us",
    isLoggedIn: req.session.isLoggedIn
  });
};

// Become host page
exports.getBecomeHost = (req, res, next) => {
  res.render("store/become-host", {
    pageTitle: "stayFinder | become-host",
    isLoggedIn: req.session.isLoggedIn
  });
};

// Contact Page
exports.getContact = (req, res, next) => {
  res.render("store/contact", {
    pageTitle: "stayFinder | contact-us",
    isLoggedIn: req.session.isLoggedIn
  });
};
// handle post contact
exports.postContact = (req, res, next) => {
  res.render("store/contactSuccess", {
    pageTitle: "stayFinder | contact-us",
    isLoggedIn: req.session.isLoggedIn
  });
};

// hosting guide
exports.getHostingGuides = (req, res, next) => {
  res.render("store/hosting-guide", {
    pageTitle: "stayFinder | hosting-guide",
    isLoggedIn: req.session.isLoggedIn
  })
}

// hosting guide
exports.getHostResources = (req, res, next) => {
  res.render("store/host-resources", {
    pageTitle: "stayFinder | host-resources",
    isLoggedIn: req.session.isLoggedIn
  })
}

// Term & Conditions
exports.getTerms = (req, res, next) => {
  res.render("store/terms", {
    pageTitle: "stayFinder | terms & conditions",
    isLoggedIn: req.session.isLoggedIn
  })
}










// Client Home
exports.getHome = (req, res, next) => {
  // callback function passing into fetchAll method of models
  const homeList = HomeModel.find().then((homeList) => {
    res.render("store/home", {
      homeList: homeList,
      pageTitle: "stayFinder",
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user
    })
  })
};

// Home Detail
exports.getHomeDetails = (req, res, next) => {



  const homeId = req.params.homeId;
  // Index page
  HomeModel.findById(homeId).then(home => {
    if (!home) {
      res.redirect("/");
    } else {
      res.render("store/home-detail", {
        home: home,
        pageTitle: "stayFinder | Home Details",
        isLoggedIn: req.session.isLoggedIn,
        user: req.session.user
      });
    }
  })
};

// Explore Page
exports.getExplore = (req, res, next) => {
  // callback function passing into fetchAll method of models
  const homeList = HomeModel.find().then((homeList) => {
    res.render("store/explore", {
      homeList: homeList,
      pageTitle: "stayFinder | explore",
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user
    })
  })
};



exports.getFavourite = async (req, res, next) => {
  const userId = req.session.user._id;
  const user = await UserModel.findById(userId).populate('favourites')
  res.render("store/favourites-home-list", {
    favouriteHome: user.favourites,
    pageTitle: "My Favourites",
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user
  });
};

// Add To Favourite
exports.postAddToFavourite = async (req, res, next) => {
  const homeId = req.body.id;
  const userId = req.session.user._id;
  const user = await UserModel.findById(userId);
  if (!user.favourites.includes(homeId)) {
    user.favourites.push(homeId);
    user.save()
  }
  res.redirect("/favourites");

}

exports.postRemoveFromFavourites = async (req, res, next) => {
  const homeId = req.body.id;
  const userId = req.session.user._id;
  const user = await UserModel.findById(userId);

  user.favourites = user.favourites.filter(
    fav => fav.toString() !== homeId
  );

  await user.save();
  res.redirect("/favourites");
};