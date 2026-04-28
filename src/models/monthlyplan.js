import mongoose from "mongoose";
import { Member } from "./member.js";

const monthlyPlanSchema = mongoose.Schema(
    {
        chittiId:
        {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        chittiNumber : Number,
        monthNumber: Number,
        pata: Number,
        receiveAmount: Number,
        winnerId:
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: Member
        },
        winner : String,
        type:
        {
            type: [String],
            enum: ['past', 'present', 'future'],
            default : []
        }
    }
)

export const MonthlyPlan = mongoose.model("MonthlyPlan", monthlyPlanSchema)