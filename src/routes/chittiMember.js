import express from 'express';
import {InsertchittiMember} from '../controllers/chittiMember_controller.js';
import {Auth} from '../middlewares/userAuth.js'
export const chitiMemberRouter = express.Router();

chitiMemberRouter.post('/addchittiMember',Auth,InsertchittiMember);