const express = require("express");
const storeRouter = express.Router();

// importing controllers
const storeController = require("../controllers/storeController");

// Main Page Routing
storeRouter.get("/", storeController.getHome);
storeRouter.get("/home/:homeId", storeController.getHomeDetails);

// Normal Page Routing
storeRouter.get("/about-us", storeController.getAbout);
storeRouter.get("/contact-us", storeController.getContact);
storeRouter.post("/contact-us", storeController.postContact);
storeRouter.get("/explore", storeController.getExplore);
storeRouter.get("/become-host", storeController.getBecomeHost);
storeRouter.get("/hosting-guide", storeController.getHostingGuides);
storeRouter.get("/host-resources", storeController.getHostResources);
storeRouter.get("/terms", storeController.getTerms);


storeRouter.get("/favourites", storeController.getFavourite);
storeRouter.post("/favourites", storeController.postAddToFavourite);
storeRouter.post("/remove-favourites", storeController.postRemoveFromFavourites);

// exporting User Router
exports.storeRouter = storeRouter;
