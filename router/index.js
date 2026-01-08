import {Router} from "express"
import mailRouter from "./mail/index.js";

const router = Router()

router.use("/mail", mailRouter)
export default router;