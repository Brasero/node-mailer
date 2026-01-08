import {Router} from "express"
import {sendMailTo, sendValidationEmailTo} from "../../controller/mail.controller.js";

const router = Router()

router.post("/send", sendMailTo)
router.post("/validateEmail", sendValidationEmailTo)

export default router;