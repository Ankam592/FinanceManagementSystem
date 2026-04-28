import express from 'express';
import {LoginPage,SignUpPage,HomePage,LogoutPage,Insertfield, getAllEmails} from '../controllers/member_controller.js';
import {Auth} from '../middlewares/userAuth.js'
export const memberrouter = express.Router();

memberrouter.get('/',Auth,HomePage);
memberrouter.post('/login',Auth,LoginPage);
memberrouter.post('/signup',Auth,SignUpPage);
memberrouter.get('/logout',Auth,LogoutPage);
memberrouter.get('/getAllEmails',Auth,getAllEmails)
memberrouter.post('/insert/:email',Auth,Insertfield);