import express from 'express';
import multer from 'multer';
export const paymentRouter = express.Router();
import { Auth } from '../middlewares/userAuth.js';
import { InsertPayment } from '../controllers/payment_controller.js';
import { storage } from '../middlewares/fileUpload.js';
const upload = multer({storage});

paymentRouter.post('/addPayment',Auth,upload.single("paymentReceipt"),InsertPayment)
