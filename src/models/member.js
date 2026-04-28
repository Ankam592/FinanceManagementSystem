import mongoose from 'mongoose';

const memberSchema = mongoose.Schema(
    {
        firstname:
        {
            type: String,
            required: true
        },
        lastname:
        {
            type: String,
            required: true
        },
        chittiId:
        {
            type:mongoose.Schema.Types.ObjectId,
            required : true
        },
        email:
        {
            type: String,
            required: true
        },
        password:
        {
            type: String,
            required: true
        },
        phonenumber:
        {
            type: String,
            required: true
        },
        hno:
        {
            type: String,
            required: true
        },
        area:
        {
            type: String,
            required: true
        },
        village:
        {
            type: String,
            required: true
        },
        district:
        {
            type: String,
            required: true
        },
        aadharnumber:
        {
            type: Number,
            required: true
        },
        pannumber:
        {
            type: String,
            required: false
        }
    },
    {
        timestamps: true
    }
) 

export const Member = mongoose.model("Member",memberSchema);