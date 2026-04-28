import { Chitti } from "../models/chitti.js";

export const InsertChitti = async (req, res) => {
    const { chitti_number, Total_members, Total_amount, monthly_amount ,startDate} = req.body;
    const chitti_pata_pattern = req.file;
    console.log(chitti_number, Total_members, Total_amount, monthly_amount ,startDate,chitti_pata_pattern);
    const chitti = await Chitti.insertOne(
        {
            chittiNumber: chitti_number,
            totalAmount: Total_amount,
            monthlyAmount: monthly_amount,
            totalMembers: Total_members,
            startDate: startDate,
            chitti_pata_pattern: chitti_pata_pattern.destination
        }
    )

}