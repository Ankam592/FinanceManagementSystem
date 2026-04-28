import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
import mongoose from 'mongoose';
import cp from 'cookie-parser'
import { memberrouter } from './src/routes/member.js';
import { chittirouter } from './src/routes/chitti.js';
import { monthlyrouter } from './src/routes/monthlyplan.js';
import { paymentRouter } from './src/routes/payment.js';
import { chitiMemberRouter } from './src/routes/chittiMember.js';

app.use(express.urlencoded({extended:false}))
app.use(express.json());
app.use(express.text());
app.use(cp());

mongoose.connect(`mongodb+srv://manojkumarankam:tO3IV96OHz8Mebqu@mongodb.v9ifeve.mongodb.net/ChitFund`).
then((res)=>
{
     console.log("Successfully connected to MongoDB")
})
.catch((err)=>
{
  console.log("Something went wrong in DB Connection!" , err)
})

app.use('/member',memberrouter)
app.use('/chitti',chittirouter)
app.use('/monthly',monthlyrouter)
app.use('/payment/',paymentRouter)
app.use('/chitMember/',chitiMemberRouter)

app.listen(8080,()=>
{
   console.log("Server started listening!")
})