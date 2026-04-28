import { chitMember } from "../models/chitMember.js";
import { Chitti } from "../models/chitti.js";

export const InsertchittiMember = async (req, res) => {
    const { chitNumber, sharedPercentage, email, hasTakenChit } = req.body;
    const chiti = await Chitti.findOne({ chittiNumber: chitNumber });
    if (chiti) {
        const prevMem = await chitMember.find({});
        console.log(prevMem)
        console.log(prevMem.length);
        const chitiMember = await chitMember.insertOne(
            {
                chitId:chiti._id,
                chittiNumber:chitNumber,
                monthNumber: 17,
                SerialNo: prevMem.length + 1,
                sharedPercentage: sharedPercentage,
                email: email,
                hasTakenChit: hasTakenChit
            }
        )
        if(chitiMember)
        {
            res.status(200).json({"message":`Successfully added ${email} in ${chitNumber}th chit`})
        }
        else
        {
             res.status(501).json({"message":`Something went wrong `})

        }
    }


}