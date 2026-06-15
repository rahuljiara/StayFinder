require("dotenv").config();
// Core Module
const path = require('path');

// External Module

// Express
const express = require('express');
const multer = require('multer');

// Mongoose
const mongoose = require('mongoose');
// session
const session = require('express-session');
// mongo-session connection
const MongoDBStore = require('connect-mongodb-session')(session);

// Internal Module
const rootPath = require("./utils/rootPath");
const { storeRouter } = require("./routes/storeRouter")
const { hostRouter } = require("./routes/hostRouter")
const { authRouter } = require("./routes/authRouter")


// Controller
const errorController = require("./controllers/errorsController");


const app = express();

// making folder public.
app.use(express.static(path.join(rootPath, "public")));
app.use(express.static(path.join(rootPath, "uploads")));

// during image fetched from database path to access image is different to redirect to upload/ we are doing this
app.use("/uploads", express.static(path.join(rootPath, "uploads")))
app.use("/home/uploads", express.static(path.join(rootPath, "uploads")))
app.use("/host/host-home/uploads/", express.static(path.join(rootPath, "uploads")))
app.use("/host/uploads/", express.static(path.join(rootPath, "uploads")))

// ejs setup
app.set('view engine', 'ejs')
app.set('views', path.join(rootPath, "views"));


// Save session to the database
const store = new MongoDBStore({
  uri: process.env.DB_PATH,
  collection: 'session'
})

// saving photo to disk
const storage = multer.diskStorage({
  destination: (req, res, cb) => {
    // creating a uploads folder in public folder to store image
    cb(null, "uploads/")
  },
  filename: (req, file, cb) => {
    // Date.now - Number of milliseconds since Jan 1, 1970, give unique number every time file saved like (1781185919415-Image)
    cb(null, Date.now() + "-" + file.originalname);
  }
})


// Request parsing
app.use(express.urlencoded({ extended: true }));
// Multipart handling
app.use(multer({ storage }).single('image'));


//  session object
app.use(session({
  secret: "Login key",
  resave: false,
  saveUninitialized: true,
  store: store
}))

app.use((req, res, next) => {
  res.locals.isLoggedIn = req.session.isLoggedIn;
  res.locals.user = req.session.user;
  next();
})

// Routing
app.use(authRouter);
app.use(storeRouter);
app.use(hostRouter);

// redirect to login page id user is not loggedin
app.use("/host", (req, res, next) => {
  if (!req.session.isLoggedIn) {
    return res.redirect("/login");
  }
  next();
})

app.use(errorController.pageNotFound);

const PORT = process.env.PORT || 3000;

// Starting server based on database connections.
mongoose.connect(process.env.DB_PATH).then(() => {
  app.listen(PORT, () => {
    console.log(`Server Started at http://localhost:${PORT}`);
  })
}).catch(err => {
  console.log("Error While Connecting to database...", err) 
})