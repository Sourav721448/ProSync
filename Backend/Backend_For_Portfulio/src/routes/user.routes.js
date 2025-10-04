import {Router} from 'express';
import {loginUser,
    logoutUser,
    registerUser,
    submitContact,
    getCurrentUser,
    updateGithub,
    updateLinkedin
    } from '../controllers/user.controllers.js';

import { upload } from '../middlewares/multer.middlewares.js';
import {verifyJWT} from '../middlewares/auth.middlewares.js';
const router=Router()

router.route("/register").post(
    upload.fields([
        {
            name:"avatar",
            maxCount:1
        },{
            name:"coverImage",
            maxCount:1
        }
    ]),
    registerUser );

// ✅ New route to get current user
router.route("/UserDetails").get(verifyJWT, getCurrentUser);

router.route("/login").post(loginUser)

router.route("/logout").post(verifyJWT,logoutUser)

router.route("/submit-contact").post(submitContact)
router.route("/update/github").put(verifyJWT, updateGithub);
router.route("/update/linkedin").put(verifyJWT, updateLinkedin);

export default router 