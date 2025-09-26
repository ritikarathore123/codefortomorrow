import { register,login,getuser,getuserbyid ,forget,reset} from "../controller/usercontroller.js";

import express, { Router } from 'express'
import { authUser } from "../middleware/authmiddleware.js";

const router = express.Router()

router.post('/register',register)
router.post('/login',login)
router.get('/',getuser)
router.get('/:id', authUser,getuserbyid)
router.post('/',login)
router.post('/forget',forget)
router.post('/reset',reset)

export default router