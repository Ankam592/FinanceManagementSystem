import express from 'express';
export const chittirouter = express.Router();
import { Auth } from '../middlewares/userAuth.js';
import { storage } from '../middlewares/fileUpload.js';
import { InsertChitti } from '../controllers/chitti_controller.js';
import multer from 'multer';
const upload = multer({storage});

chittirouter.post('/addChittiMember',Auth,upload.single("chitti_pata_pattern"),InsertChitti);
