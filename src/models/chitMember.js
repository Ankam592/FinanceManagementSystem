import mongoose from 'mongoose';
import { Chitti } from './chitti.js';

const chitMemberSchema = mongoose.Schema(
    {
        chitId:
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: Chitti
        },
        chittiNumber : Number,
        monthNumber: Number,
        SerialNo: Number,
        sharedPercentage: Number,
        email: String,
        hasTakenChit:
        {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
)

export const chitMember = mongoose.model("ChitMember",chitMemberSchema);