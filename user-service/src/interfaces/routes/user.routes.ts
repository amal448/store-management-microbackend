import { Router } from "express";
import { UserController } from "../controllers/user.controller";

const router = Router();

router.post("/create-user", UserController.create);
router.post("/update-user", UserController.update);
router.get("/getalluser", UserController.getall);
router.get("/getuser", UserController.getuser);
// router.get("/get-managers", UserController.getmanagers);


export default router;
