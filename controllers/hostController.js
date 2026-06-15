// importing model to handle data
const HomeModel = require("../models/HomeModel");
const fs = require('fs');

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    pageTitle: "stayFinder | add-home",
    editing: false,
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user
  });
};


// Add New Home
exports.postAddHome = (req, res, next) => {
  console.log("POST ADD HOME CALLED");
  // destructuring to aviod repeatation  
  if (!req.file) {
    return res.status(400).send("Image upload failed or no image selected.");
  }

  console.log("BODY:", req.body);
  console.log("FILE:", req.file);


  const {
    propertyTitle,
    propertyType,
    country,
    state,
    city,
    fullAddress,
    nearbyLandmark,
    guests,
    bedrooms,
    beds,
    bathrooms,
    amenities,
    price,
    description,
  } = req.body;

  const home = new HomeModel({
    propertyTitle,
    propertyType,
    country,
    state,
    city,
    fullAddress,
    nearbyLandmark,
    guests,
    bedrooms,
    beds,
    bathrooms,
    amenities,
    price,
    description,
    // upload path of the image from file.
    image: req.file.path
  });

  // using save method from the class to save form data into database
  home.save().then((data) => {
    console.log("Home saved successfully!", data);
  });
  res.redirect("/host/host-home");
};

// get all home of host
exports.getHostHome = (req, res, next) => {
  HomeModel.find().then((homeList) => {
    res.render("host/host-home", {
      homeList: homeList,
      pageTitle: "Host | Home",
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user
    })
  })
};

// Host  Home Detail
exports.getHostHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  HomeModel.findById(homeId).then((home) => {
    if (!home) {
      res.redirect("/host-dashboard");
    } else {
      console.log(home)
      res.render("host/host-home-detail", {
        home: home,
        pageTitle: "Host | Home Details",
        isLoggedIn: req.session.isLoggedIn,
        user: req.session.user
      });
    }
  })
};

// Edit Home
exports.getHostEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  // req.query.editing is string to convert into boolean use === 'true'
  const editing = req.query.editing === "true";
  HomeModel.findById(homeId).then(home => {
    if (!home) {
      return res.redirect("/host/host-home");
    } else {
      res.render("host/edit-home", {
        pageTitle: "Host | edit-home",
        editing: editing,
        home: home,
        isLoggedIn: req.session.isLoggedIn,
        user: req.session.user
      });
    }
  });
};

// Handle post for edit home

exports.postEditHome = (req, res, next) => {
  console.log("POST Edit HOME CALLED");
  const {
    _id,
    propertyTitle,
    propertyType,
    country,
    state,
    city,
    fullAddress,
    nearbyLandmark,
    guests,
    bedrooms,
    beds,
    bathrooms,
    amenities,
    price,
    description,
  } = req.body;


  HomeModel.findById(_id).then(home => {
    home._id = _id;
    home.propertyTitle = propertyTitle;
    home.propertyType = propertyType;
    home.country = country;
    home.state = state;
    home.city = city;
    home.fullAddress = fullAddress;
    home.nearbyLandmark = nearbyLandmark;;
    home.guests = guests;
    home.bedrooms = bedrooms;
    home.beds = beds;
    home.bathrooms = bathrooms;
    home.amenities = amenities;
    home.price = price;
    home.description = description;

    // update image only if file is uploaded
    if (req.file) {
      fs.unlink(home.image, err => {
        if (err) {
          console.log("Error while unlinking previous file")
        }
      })
      home.image = req.file.path;
    }

    home.save().then(() => {
      console.log("Updated....")
    }).catch(err => {
      console.log("Error while updating Home!", err);
    })
    res.redirect("/host/host-home");
  }).catch(err => {
    console.log("Error while finding Home!", err);
  })

};

exports.postDeleteHostHome = (req, res, next) => {
  const homeId = req.params.homeId;
  HomeModel.findByIdAndDelete(homeId).then(home => {
    if (!home) {
      console.log("Error while deleteing");
    }
    console.log("Home Deleted...")
    res.redirect("/host/host-home");
  })
}








