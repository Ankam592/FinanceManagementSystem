import { Chitti } from "../models/chitti.js";
import { Member } from "../models/member.js";
import { Payment } from "../models/payment.js";

export const InsertPayment = async (req, res) => {
    const { chitti_number, person, monthNumber, amount, status, paidDate } = req.body;
    const file = req.file;
    console.log(chitti_number, person, monthNumber, amount, status, paidDate);
    const chitti_ = await Chitti.findOne({ chittiNumber: chitti_number });
    if (chitti_) {
        const payment = await Payment.insertOne({
            chittiId: chitti_._id,
            chittiNumber : chitti_number,
            person: person,
            monthNumber: monthNumber,
            amount: amount,
            status : status,
            paidDate: paidDate,
            paymentReceipt : `${file.destination}-${person}`
        })
        if(payment)
        {
            res.status(200).json({"message":"successfully saved the payment "})
        }
        else
        {
            res.status(501).send("something went wrong!")
        }
    }
}