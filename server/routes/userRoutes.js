import express from 'express';
import { auth } from '../middlewares/auth.js';
import { getPublishedCreations, getUserCreations, toggleLikeCreations } from '../controlers/userController.js';

const userRouter = express.Router()

userRouter.get('/get-user-creations', auth, getUserCreations)
userRouter.get('/get-publish-creations', auth, getPublishedCreations)
userRouter.post('/toggle-like-creations', auth, toggleLikeCreations)


export default userRouter;