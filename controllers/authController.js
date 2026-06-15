const { check, validationResult } = require("express-validator");
const UserModel = require("../models/UserModel");
const bcrypt = require('bcryptjs')

exports.getLogin = (req, res, next) => {
  res.render('auth/login', {
    pageTitle: "StayFinder | login",
    isLoggedIn: false,
    errors: [],
    oldInput: { email: "" },
    user: {}
  });
}

// Login Post
exports.postLogin = async (req, res, next) => {
  const { email, password } = req.body;

  const user = await UserModel.findOne({ email: email });
  if (!user) {
    return res.status(422).render('auth/login', {
      pageTitle: "StayFinder | login",
      isLoggedIn: false,
      errors: ["User doesn't exist"],
      oldInput: { email },
      user: {}
    });
  }

  // compare input from user object password
  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    return res.status(422).render('auth/login', {
      pageTitle: "StayFinder | login",
      isLoggedIn: false,
      errors: ["Invalid password"],
      oldInput: { email },
      user: {}
    });
  }

  console.log("Logged In Successfully!")
  //  sessions
  req.session.isLoggedIn = true;

  // put user object in session
  req.session.user = user;
  req.session.save(err => {
    if (err) {
      console.error("Session save failed:", err);
      return res.redirect("/login");
    }

    console.log("Session saved successfully");
    res.redirect("/");
  });
}

// signup 
exports.getSignup = (req, res, next) => {

  res.render('auth/signup', {
    pageTitle: "StayFinder | create an account",
    isLoggedIn: false,
    errors: [],
    oldInput: { firstName: "", lastName: "", email: "", password: "", userType: "", terms: "" },
    user: {}
  });
}

// signup post handling
exports.postSignup = [
  check("firstName")
    .trim()
    .isLength({ min: 4 })
    .withMessage("Name length should be minimum 4")
    .matches(/[A-Za-z]+$/)
    .withMessage("Name should be only alphabets."),

  check("lastName")
    .trim()
    .isLength({ min: 2 })
    .withMessage("Name length should be minimum 2")
    .matches(/[A-Za-z]+$/)
    .withMessage("Name should be only alphabets."),

  check("email")
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),

  check("password")
    .isLength({ min: 8 })
    .withMessage("Password shoould be atleast 8 characters long")
    .matches(/[A-Z]/)
    .withMessage("Password should contain atleast one uppercase letter")
    .matches(/[a-z]/)
    .withMessage("Password should contain atleast one lowercase letter")
    .matches(/[0-9]/)
    .withMessage("Password should contain atleast one number")
    .matches(/[!@#$%^&*]/)
    .withMessage("Password should contain at least one special character")
    .trim(),

  check("confirmPassword")
    .trim()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Password does't match");
      }
      return true;
    }),

  check("userType")
    .notEmpty()
    .withMessage("Please select user type")
    .isIn(['guest', 'host'])
    .withMessage("Invalid user type"),

  check("terms")
    .notEmpty()
    .withMessage("Please accept terms and conditions")
    .custom((value, { req }) => {
      if (value !== "on") {
        throw new Error("Please accept terms and conditions")
      }
      return true;
    }),

  (req, res, next) => {
    const { firstName, lastName, email, password, userType, terms } = req.body;
    // got validation result
    const errors = validationResult(req);

    // if errors are not empty then send status code 422 and re-render with old input by user.
    if (!errors.isEmpty()) {
      return res.status(422).render("auth/signup", {
        pageTitle: "StayFinder | create an account",
        isLoggedIn: false,
        errors: errors.array().map(err => err.msg),
        oldInput: { firstName, lastName, email, password, userType, terms },
        user: {}
      })
    }

    bcrypt.hash(password, 12).then(hashedPassword => {
      const user = new UserModel({ firstName, lastName, email, password: hashedPassword, userType });
      return user.save()
      console.log("Account Created Successfully!");
    }).then(() => {
      res.redirect("/login");
    }).catch(err => {
      return res.status(422).render("auth/signup", {
        pageTitle: "StayFinder | create an account",
        isLoggedIn: false,
        errors: [err.message],
        oldInput: { firstName, lastName, email, password, userType },
        user: {}
      })
    })





  }
];




exports.getLogout = (req, res, next) => {

  req.session.destroy(() => {
    res.redirect("/login");
  })
} 