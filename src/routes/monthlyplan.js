import express from 'express';
import { MonthlyPlan } from '../models/monthlyplan.js';
import { InsertMonthlyPlan } from '../controllers/monthly_controller.js';
import { Auth } from '../middlewares/userAuth.js';
export const monthlyrouter = express.Router();

monthlyrouter.post('/addMonth',Auth,InsertMonthlyPlan);