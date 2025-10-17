import express from "express";
import { Router, Request, Response } from "express";
import { getUsers, addUsers , updateUser} from "../controllers/userControllers";

const router = express.Router();

router.get("/", getUsers);
router.post("/",addUsers);
router.put("/:id", updateUser);

export default router;