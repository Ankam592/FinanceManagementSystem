import mongoose from "mongoose";

const chittiSchema = mongoose.Schema(
    {
        chittiNumber:
        {
            type: Number,
        },
        totalAmount: Number,
        monthlyAmount: Number,
        totalMembers: Number,
        startDate: Date,
        chitti_pata_pattern:String
    },
    {
        timestamps: true
    }
)

export const Chitti = mongoose.model("Chitti",chittiSchema);