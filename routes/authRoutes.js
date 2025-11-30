import express from "express";
import {
  registerController,
  loginController,
  testController,
} from "../controllers/authController.js";
import { isAdmin, requireSignIn } from "../middlewares/authmiddlewave.js";

const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/admin-auth", requireSignIn, isAdmin, (req, res) => {
  res.status(200).send({ ok: true })
});
router.get("/test", requireSignIn, isAdmin, testController);

export default router;
