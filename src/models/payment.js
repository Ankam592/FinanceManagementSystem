import mongoose from "mongoose";
import { Member } from "./member.js";
import { MonthlyPlan } from "./monthlyplan.js";

const paymentSchema = mongoose.Schema(
    {
        chittiId:
        {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        chittiNumber : Number,
        person:String,
        monthNumber:
        {
            type: Number,
        },
        amount: Number,
        status:
        {
            type: [String],
            enum: ["paid", "pending"],
            default : 'pending'
        },
        paidDate:
        {
            type: Date
        },
        paymentReceipt : String,

    }
)

export const Payment = mongoose.model("Payment", paymentSchema);