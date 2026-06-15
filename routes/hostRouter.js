const express = require("express");
const hostRouter = express.Router();

// importing controller
const hostController = require("../controllers/hostController");

// Routing
hostRouter.get("/host/host-home", hostController.getHostHome);
hostRouter.get("/host/host-home/:homeId", hostController.getHostHomeDetails);
hostRouter.get("/host/edit-home/:homeId", hostController.getHostEditHome);
hostRouter.post("/host/edit-home", hostController.postEditHome);
hostRouter.get("/host/delete-home/:homeId", hostController.postDeleteHostHome);
hostRouter.get("/host/add-home", hostController.getAddHome);
hostRouter.post("/host/add-home", hostController.postAddHome);

// Exporting Host Router
exports.hostRouter = hostRouter;
