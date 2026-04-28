import { Chitti } from "../models/chitti.js";
import { Member } from "../models/member.js";
import { MonthlyPlan } from "../models/monthlyplan.js"

export const InsertMonthlyPlan = async (req, res) => {
    const { chitti_number, month_number, pata, winner, type } = req.body;
    console.log(chitti_number, month_number, pata, winner, type);
    const wnr = await Member.findOne({ email: winner });
    console.log(wnr)
    const chitti_ = await Chitti.findOne({ chittiNumber : chitti_number });
    console.log(chitti_)
    if (chitti_) {
        const monthly = await MonthlyPlan.insertOne(
            {
                chittiId: chitti_._id,
                chittiNumber : chitti_number,
                monthNumber: month_number,
                pata: pata,
                receiveAmount: chitti_.totalAmount - pata,
                winnerId: wnr._id ? wnr._id : '',
                winner : winner,
                type: 'present'
            }
        )
        res.status(200).json({ "message": `Successfully Inserted the ${month_number}th monthly plan` })
    }
    else {
        res.status(404).send("please check the chitti number/id")
    }
}